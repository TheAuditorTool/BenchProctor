# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateJobsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_jobs
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    session.update(display_name: parsed_bool.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
