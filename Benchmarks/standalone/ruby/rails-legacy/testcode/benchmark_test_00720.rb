# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_tasks
    user_input = request.headers["X-Custom-Header"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    peer_field_value = (request.query_parameters[:template] || "index.html").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    block = "/var/app/data/" + data
    File.write(block, "data")
    render json: { status: "ok", template: File.file?(peer_checked_path) }
  end
end
