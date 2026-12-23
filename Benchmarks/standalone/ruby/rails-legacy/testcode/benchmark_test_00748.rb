# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CreateLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_leads
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    peer_field_value = (request.headers["X-Weight"] || "2").to_s
    strip = Float(peer_field_value, exception: false).to_s
    section_sheet = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + section_sheet.to_s)
    render json: { weight: strip, logged: true }
  end
end
