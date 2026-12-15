# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_credits
    user_input = request.host.to_s
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    JSON::Parser.new(data, create_additions: false).parse
    render json: { status: "ok" }
  end
end
