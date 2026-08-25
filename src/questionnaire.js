export const questionnaire = [
  {
    id: "service",
    text: "What type of service are you interested in?",
    type: "choice",
    options: [
      {
        id: "website",
        label: "Website",
      },
      {
        id: "mobile",
        label: "Mobile App",
      },
      {
        id: "ecommerce",
        label: "E-commerce",
      },
      {
        id: "other",
        label: "Other",
        requiresText: true,
      },
    ],
  },

  {
    id: "budget",
    text: "What is your approximate budget?",
    type: "choice",
    options: [
      {
        id: "under_1000",
        label: "Under $1,000",
      },
      {
        id: "1000_2500",
        label: "$1,000–$2,500",
      },
      {
        id: "2500_5000",
        label: "$2,500–$5,000",
      },
      {
        id: "over_5000",
        label: "Over $5,000",
      },
    ],
  },

  {
    id: "timeline",
    text: "When would you like the project completed?",
    type: "choice",
    options: [
      {
        id: "asap",
        label: "As soon as possible",
      },
      {
        id: "one_month",
        label: "Within 1 month",
      },
      {
        id: "three_months",
        label: "Within 3 months",
      },
      {
        id: "no_deadline",
        label: "No specific deadline",
      },
    ],
  },

  {
    id: "business_type",
    text: "What type of business is this for?",
    type: "choice",
    options: [
      {
        id: "restaurant",
        label: "Restaurant",
      },
      {
        id: "ecommerce",
        label: "E-commerce",
      },
      {
        id: "service_business",
        label: "Service Business",
      },
      {
        id: "personal",
        label: "Personal Project",
      },
      {
        id: "other",
        label: "Other",
        requiresText: true,
      },
    ],
  },

  {
    id: "additional_information",
    text: "Do you have any additional information you'd like to share?",
    type: "choice",
    options: [
      {
        id: "yes",
        label: "Yes",
        requiresText: true,
      },
      {
        id: "no",
        label: "No",
      },
    ],
  },
];
