# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ScheduleRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_rosters
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    extent = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    $stderr.puts("action=" + extent.to_s)
    render json: { unit: peer_field_value, logged: true }
  end
end
