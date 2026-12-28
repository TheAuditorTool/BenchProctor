# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RescheduleReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_reviews
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (request.headers["X-Template"] || "index.html").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    session[:last_template] = File.file?(peer_checked_path)
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    detail = "/var/app/data/" + data
    send_file(detail.to_s)
  end
end
