# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateDevicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_devices
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    unless data =~ /^[a-zA-Z0-9_.%]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    fragment = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(fragment)
    render json: { exit_status: status.exitstatus }
  end
end
