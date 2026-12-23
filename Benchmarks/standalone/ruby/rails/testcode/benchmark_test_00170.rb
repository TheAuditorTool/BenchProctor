# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchProgramsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_programs
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    caption = []
    user_input.to_s.split(',', -1).each { |quote_card| caption << quote_card.strip }
    data = caption.join(',')
    peer_field_value = (request.query_parameters[:attachment] || "readme.md").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    sample = "/var/app/data/" + data
    File.delete(sample)
    render json: { status: "ok", attachment: File.file?(peer_checked_path) }
  end
end
