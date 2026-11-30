import getAssetUrl from "../utils/assetHelper";

const projects = [
    {
        project_title: "Vision Anatomy",
        project_type: "MR Medical Education Platform",
        associated_with: "Jajal Medical",
        project_description: "Built an immersive Mixed Reality anatomy application for medical education, enabling real-time interaction with 200,000+ anatomical structures via hand tracking and controllers.",
        project_description_points: [
            {
                point_icon: "🧠",
                point_heading: "MR Anatomy App",
                point_description: "Immersive medical education & training on Meta Quest"
            },
            {
                point_icon: "🖐",
                point_heading: "Interactive 3D Models",
                point_description: "Visualize & manipulate bones, organs & tissues in real-time"
            },
            {
                point_icon: "🎓",
                point_heading: "Hands-On Learning",
                point_description: "Enhanced anatomy understanding through VR interactions"
            }
        ],
        tools: ["Unity3D", "Meta Quest", "Mixed Reality", "Hand Tracking"],
        links: [
            {
                button_icon_class: "bi bi-globe",
                button_text: "Website",
                button_link: "https://www.visionanatomy.com/"
            }
        ],
        project_media: [
            getAssetUrl("/projects/vision_anatomy/0.mp4"),
            getAssetUrl("/projects/vision_anatomy/1.jpg"),
            getAssetUrl("/projects/vision_anatomy/2.jpg"),
            getAssetUrl("/projects/vision_anatomy/3.jpg")
        ]
    },
    {
        project_title: "VR Surgical Simulation",
        project_type: "Virtual Reality Surgical Training",
        associated_with: "Jajal Medical",
        project_description: "Developed and successfully shipped a VR surgery training platform on Meta App Lab, making complex surgical procedures accessible to trainees—including Ankle Replacement, Fibula Flap, and Hip Replacement.",
        project_description_points: [
            {
                point_icon: "🏥",
                point_heading: "VR Surgery Training",
                point_description: "Accessible on Meta App Lab"
            },
            {
                point_icon: "💻",
                point_heading: "Desk-Based Learning",
                point_description: "Democratizing complex surgical training"
            },
            {
                point_icon: "🎯",
                point_heading: "Impact",
                point_description: "Hands-on practice without needing an operating room"
            }
        ],
        tools: ["Unity3D", "Meta Quest", "Virtual Reality"],
        links: [
            {
                button_icon_class: "bi bi-box-arrow-up-right",
                button_text: "App Lab (Live Demo)",
                button_link: "https://www.meta.com/en-gb/experiences/3d-surgical/5379050108874597/"
            }
        ],
        project_media: [
            getAssetUrl("/projects/vr_surgical_simulation/total_ankle_replacement.mp4"),
            getAssetUrl("/projects/vr_surgical_simulation/fibula_flap.mp4")
        ]
    },
    {
        project_title: "MR Assisted Surgery Prototype",
        project_type: "Internal R&D • MR Surgery Prototype",
        associated_with: "Jajal Medical",
        project_description: "Developed an internal R&D MR prototype that overlays patient-specific bones and customized implants onto the surgical field via Meta Quest, providing surgeons with real-time spatial context. Demonstrated to SPARSH Hospital.",
        project_description_points: [
            {
                point_icon: "🏥",
                point_heading: "MR-Assisted Surgery",
                point_description: "Patient-centered surgical precision"
            },
            {
                point_icon: "🥽",
                point_heading: "Technology",
                point_description: "CT fused scans overlaid via Meta Quest"
            },
            {
                point_icon: "🎯",
                point_heading: "Impact",
                point_description: "Enhanced spatial orientation & surgical confidence"
            }
        ],
        tools: ["Unity3D", "Meta Quest", "Mixed Reality", "Hand Tracking"],
        links: [],
        project_media: [
            getAssetUrl("/projects/mr_assisted_surgery_prototype/SPARSH-Hospital-Hennur-Road.mp4")
        ]
    },
    {
        project_title: "Face Mask Detection (Academic)",
        project_type: "Computer Vision & Deep Learning",
        associated_with: "Sardar Patel University",
        project_description: "Built a real-time face mask detection system using YOLOv5, achieving ~60% accuracy in live test scenarios. Demonstrates applied ML skills in computer vision and object detection pipelines.",
        project_description_points: [
            {
                point_icon: "😷",
                point_heading: "Real-Time Detection",
                point_description: "Prototype built using YOLOv5"
            },
            {
                point_icon: "⚡",
                point_heading: "Fast Inference",
                point_description: "Detects masks in live video scenarios"
            }
        ],
        tools: ["Computer Vision", "OpenCV", "Deep Learning", "YOLOv5"],
        links: [],
        project_media: [
            getAssetUrl("/projects/face_mask_detection/1.mp4"),
            getAssetUrl("/projects/face_mask_detection/2.mp4")
        ]
    },
    {
        project_title: "SooperparK @ Sayajibaug",
        project_type: "GEO Location-Based AR Park",
        associated_with: "Trium Designs",
        project_description: "Contributed to one of the world's first GEO location-based AR parks, integrating 10+ AR scenes mapped to real geographic locations at Sayajibaug, Vadodara.",
        project_description_points: [
            {
                point_icon: "🌎",
                point_heading: "Geo-Location AR",
                point_description: "World's first geo-location AR park in Vadodara"
            },
            {
                point_icon: "📱",
                point_heading: "Mobile AR",
                point_description: "Explore 3D nano maps & Simspot icons across 20 locations"
            },
            {
                point_icon: "🦕",
                point_heading: "Mobile AR",
                point_description: "Solar system, dinosaurs, WWII, marine life & ISS"
            }
        ],
        tools: ["Unity3D", "Hand-held AR", "Geo-based AR", "Simulation"],
        links: [
            {
                button_icon_class: "bi bi-globe",
                button_text: "Website",
                button_link: "https://www.sooperpark.com/"
            }
        ],
        project_media: [
            getAssetUrl("/projects/sooperpark/SooperparK-Sayajibaug-Vadodara.mp4"),
            getAssetUrl("/projects/sooperpark/SooperparK-AR-park.mp4")
        ]
    },
    {
        project_title: "VueXR",
        project_type: "AR/VR Media Sharing Platform",
        associated_with: "Trium Designs",
        project_description: "Contributed to the development of AR/VR SDKs and performance-optimized 3D simulations for a cross-platform XR media sharing platform, enabling creators to publish immersive content across devices.",
        project_description_points: [
            {
                point_icon: "🌐",
                point_heading: "VueXR Portal",
                point_description: "GPS-based AR/VR/MR media portal on smartphones"
            },
            {
                point_icon: "🎯",
                point_heading: "Gamified Experience",
                point_description: "Earn Soopercoins by interacting with AR scenes"
            },
            {
                point_icon: "⚡",
                point_heading: "Real-Time AR",
                point_description: "Animated AR scenes rendered directly on mobile"
            }
        ],
        tools: ["Unity3D", "Hand-held AR", "Simulation"],
        links: [
            {
                button_icon_class: "bi bi-globe",
                button_text: "Website",
                button_link: "https://www.vuexr.com/"
            },
            {
                button_icon_class: "bi bi-google-play",
                button_text: "Play Store",
                button_link: "https://play.google.com/store/apps/details?id=com.VueXR"
            }
        ],
        project_media: [
            getAssetUrl("/projects/vuexr/brand_logo.png")
        ]
    }
];

export default projects;
