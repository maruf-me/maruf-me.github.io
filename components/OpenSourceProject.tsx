"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Github,
  ExternalLink,
  Download,
  Star,
  Monitor,
  Globe,
  Laptop,
  Battery,
  Wifi,
  Fingerprint,
  Palette,
  MapPin,
  Smartphone,
  Shield,
} from "lucide-react";

const OpenSourceProject = () => {
  const features = [
    {
      icon: <Monitor className="w-5 h-5" />,
      title: "Device Detection",
      description: "Identify device type (Desktop, Mobile, Tablet)",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Browser Information",
      description: "Get browser name, version, engine, and vendor",
    },
    {
      icon: <Laptop className="w-5 h-5" />,
      title: "OS Detection",
      description:
        "Detect operating system name, version, platform, and architecture",
    },
    {
      icon: <Battery className="w-5 h-5" />,
      title: "Battery Status",
      description: "Monitor battery level, charging status, and charging time",
    },
    {
      icon: <Wifi className="w-5 h-5" />,
      title: "Network Info",
      description: "Get network connection type and CPU cores",
    },
    {
      icon: <Fingerprint className="w-5 h-5" />,
      title: "Device Fingerprinting",
      description: "Generate unique, stable device identifiers",
    },
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Canvas Fingerprinting",
      description: "Advanced fingerprinting using Canvas and WebGL",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Localization",
      description: "Language preferences and timezone information",
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Hardware Details",
      description: "Screen resolution, pixel ratio, and CPU cores",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Privacy Aware",
      description: "Server-side safe with graceful fallbacks",
    },
  ];

  const technologies = [
    "TypeScript",
    "JavaScript",
    "Web APIs",
    "Canvas API",
    "WebGL",
    "Battery API",
    "Network API",
    "Device Detection",
    "Fingerprinting",
  ];

  return (
    <section id="opensource" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Open Source Contribution
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contributing to the developer community with useful libraries and
            tools
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-b">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl lg:text-3xl font-bold mb-2 flex items-center gap-2">
                    <span className="text-2xl">🔑</span>
                    @marufme/device-key
                  </CardTitle>
                  <p className="text-muted-foreground text-lg">
                    A lightweight, comprehensive device detection and
                    fingerprinting library for modern web applications
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="default" size="sm">
                    <a
                      href="https://www.npmjs.com/package/@marufme/device-key"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      NPM Package
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href="https://github.com/maruf-me/device-key"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href="https://doc-device-key.marufme.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Key Features
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="text-blue-500 mt-0.5">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-medium mb-2">Installation</h4>
                      <code className="text-sm bg-background px-2 py-1 rounded">
                        npm install @marufme/device-key
                      </code>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-medium mb-2">Quick Usage</h4>
                      <pre className="text-xs bg-background p-3 rounded overflow-x-auto">
                        {`import { DeviceKey } from '@marufme/device-key';

const deviceInfo = new DeviceKey();
console.log(deviceInfo.getDeviceType());
console.log(deviceInfo.getBrowserInfo());
console.log(deviceInfo.generateFingerprint());`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      Available on NPM
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      MIT License
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Get detailed information about user devices, browsers, and
                    generate unique device fingerprints
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default OpenSourceProject;
