# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankEnrollmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_enrollments
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    section = -> { user_input.to_s.strip }
    data = section.call
    peer_field_value = (request.headers["X-Weight"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    eval(data)
    render json: { status: "ok", weight: peer_parsed_num }
  end
end
