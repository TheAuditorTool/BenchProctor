# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class ShowUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_units
    user_input = cookies[:session_token].to_s
    data, = user_input.to_s.partition("\0")
    unless %w[ls cat date whoami].include?(data.to_s)
      render json: { error: "forbidden" }, status: 400
      return
    end
    output, status = Open3.capture2("sh", stdin_data: data.to_s + "\n")
    render json: { output: output, exit_status: status.exitstatus }
  end
end
