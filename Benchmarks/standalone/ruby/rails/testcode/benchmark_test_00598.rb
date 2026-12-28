# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DetailCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_courses
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    content = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case content
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans[data.to_s]
    limit = plan.fetch(:requests)
    render json: { requests: limit }
  end
end
