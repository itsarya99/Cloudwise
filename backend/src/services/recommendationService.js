function recommendServiceModel(input) {
  const { applicationType, users, budget, expertise, control, maintenance, security } = input;

  let model = "PaaS";
  let reason = "PaaS provides a balanced mix of control, speed, and reduced maintenance.";

  if (expertise === "high" && control === "high" && maintenance === "low") {
    model = "IaaS";
    reason = "Your team has strong technical expertise and needs high control, while preferring to manage infrastructure directly.";
  } else if (expertise === "low" && control === "low" && maintenance === "high") {
    model = "SaaS";
    reason = "SaaS minimizes technical work because the provider manages applications, updates, and infrastructure.";
  } else if (security === "high" && applicationType === "custom") {
    reason = "PaaS is suitable because it supports custom applications while reducing operating and security maintenance.";
  }

  const budgetNote =
    budget === "low"
      ? "A lower budget favors managed services because they reduce staffing and maintenance costs."
      : "Your budget allows flexibility, so the recommendation focuses on control and maintenance needs.";

  return {
    recommendedModel: model,
    explanation: `${reason} ${budgetNote}`,
    factors: {
      users,
      applicationType,
      expertise,
      control,
      maintenance,
      security,
    },
  };
}

function recommendDeploymentModel(input) {
  const { budget, security, sensitivity, scalability, organization } = input;

  let model = "Public Cloud";
  let reason = "Public Cloud is cost-effective and scales easily for most organizations.";

  if (security === "high" && sensitivity === "high" && budget !== "low") {
    model = "Private Cloud";
    reason = "Private Cloud offers stronger isolation and control for highly sensitive data.";
  } else if (sensitivity === "high" && scalability === "high") {
    model = "Hybrid Cloud";
    reason = "Hybrid Cloud keeps sensitive workloads private while using public cloud capacity for scalable services.";
  } else if (organization === "community" && security === "high") {
    model = "Community Cloud";
    reason = "Community Cloud supports several organizations with common compliance and security needs.";
  }

  return {
    recommendedModel: model,
    explanation: reason,
    factors: { budget, security, sensitivity, scalability, organization },
  };
}

module.exports = {
  recommendServiceModel,
  recommendDeploymentModel,
};
