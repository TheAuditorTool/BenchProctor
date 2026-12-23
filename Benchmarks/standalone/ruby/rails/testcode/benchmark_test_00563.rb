# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class ApproveContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_contracts
    user_input = request.headers["X-Custom-Header"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    tile = Shellwords.escape(peer_field_value)
    system("logger -t unit -- " + tile)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    output, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    render json: { output: output, exit_status: status.exitstatus }
  end
end
