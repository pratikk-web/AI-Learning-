"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Header from "../../components/Header";
import { getVideoStatus, mockGetVideoStatus } from "../../../models/heyGen";
import toast from "react-hot-toast";
import { Card, CardBody, Button, Progress } from "@heroui/react";
import { Video, Download, Share, ArrowLeft } from "lucide-react";

export default function VideoPage() {
  const params = useParams();
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [polling, setPolling] = useState(false);

  useEffect(() => {
    if (params.videoId) {
      loadVideoData();
      startPolling();
    }
  }, [params.videoId]);

  const loadVideoData = async () => {
    try {
      // Use mock function for development, switch to real API when available
      const data = await mockGetVideoStatus(params.videoId);
      setVideoData(data);
    } catch (error) {
      console.error("Error loading video:", error);
      toast.error("Failed to load video");
    } finally {
      setLoading(false);
    }
  };

  const startPolling = () => {
    setPolling(true);
    const interval = setInterval(async () => {
      try {
        const data = await mockGetVideoStatus(params.videoId);
        setVideoData(data);
        
        if (data.status === "completed" || data.status === "failed") {
          setPolling(false);
          clearInterval(interval);
          
          if (data.status === "completed") {
            toast.success("Video is ready!");
          } else {
            toast.error("Video generation failed");
          }
        }
      } catch (error) {
        console.error("Error polling video status:", error);
      }
    }, 3000); // Poll every 3 seconds

    return () => clearInterval(interval);
  };

  const handleDownload = () => {
    if (videoData?.video_url) {
      const link = document.createElement('a');
      link.href = videoData.video_url;
      link.download = `career-video-${params.videoId}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleShare = async () => {
    if (videoData?.video_url) {
      try {
        await navigator.clipboard.writeText(videoData.video_url);
        toast.success("Video link copied to clipboard!");
      } catch (error) {
        toast.error("Failed to copy link");
      }
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center py-12">
            <Progress size="lg" isIndeterminate color="primary" />
            <p className="mt-4 text-gray-600">Loading video...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Button
            variant="light"
            startContent={<ArrowLeft className="w-4 h-4" />}
            onClick={() => window.history.back()}
          >
            Back to Recommendations
          </Button>
        </div>

        <Card>
          <CardBody className="p-8">
            <div className="text-center mb-6">
              <Video className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h1 className="text-2xl font-bold mb-2">Career Guidance Video</h1>
              <p className="text-gray-600">
                Your personalized video explanation is ready
              </p>
            </div>

            {videoData?.status === "processing" && (
              <div className="text-center py-8">
                <Progress size="lg" isIndeterminate color="primary" />
                <p className="mt-4 text-gray-600">
                  Generating your video... This may take a few minutes.
                </p>
                <p className="text-sm text-gray-500">
                  Video ID: {params.videoId}
                </p>
              </div>
            )}

            {videoData?.status === "completed" && (
              <div className="space-y-6">
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                  <video
                    controls
                    className="w-full h-full"
                    poster={videoData.thumbnail_url}
                  >
                    <source src={videoData.video_url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                <div className="flex justify-center gap-4">
                  <Button
                    color="primary"
                    startContent={<Download className="w-4 h-4" />}
                    onClick={handleDownload}
                  >
                    Download Video
                  </Button>
                  <Button
                    variant="bordered"
                    startContent={<Share className="w-4 h-4" />}
                    onClick={handleShare}
                  >
                    Share Link
                  </Button>
                </div>

                <div className="text-center text-sm text-gray-500">
                  Duration: {videoData.duration} seconds
                </div>
              </div>
            )}

            {videoData?.status === "failed" && (
              <div className="text-center py-8">
                <div className="text-red-500 mb-4">
                  <Video className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Video Generation Failed</h3>
                <p className="text-gray-600 mb-4">
                  We couldn't generate your video. Please try again.
                </p>
                <Button
                  color="primary"
                  onClick={() => window.history.back()}
                >
                  Try Again
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </>
  );
}
