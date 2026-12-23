# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanPlansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_plans
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:plan_plans"]))).to_s
    data = user_input.to_s[0, 1_048_576]
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    render json: { output: output }
  end

  def store_plan_plans
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:plan_plans", params[:draft].to_s]))
    render json: { saved: true }
  end
end
