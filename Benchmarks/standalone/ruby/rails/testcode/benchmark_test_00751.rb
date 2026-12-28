# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ResumeBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_bookings
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    detail = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless detail && (detail == "/var/app/data" || detail.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    send_file(detail.to_s)
  end
end
