export function matchesAction(pattern, action) {
  if (pattern === "*" || pattern === action) return true;
  if (pattern.endsWith(":*")) return action.startsWith(pattern.slice(0, -1));
  if (pattern.startsWith("*:")) return action.endsWith(pattern.slice(1));
  return false;
}

export function evaluate(policy, action) {
  const spec = policy.spec || policy;
  for (const [index, rule] of (spec.rules || []).entries()) {
    if ((rule.actions || []).some((pattern) => matchesAction(pattern, action))) {
      return {
        decision: rule.effect === "require_approval" ? "require_approval" : rule.effect,
        matchedRule: `rule-${index}`,
        reason: `${rule.effect} by rule ${index}`,
      };
    }
  }
  return {
    decision: spec.defaultEffect || "deny",
    matchedRule: "",
    reason: `default ${spec.defaultEffect || "deny"}`,
  };
}

