# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_ratings
    user_input = request.headers["Authorization"].to_s
    data = [user_input, nil].compact.first
    peer_field_value = (request.headers["X-Label"] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_label] = peer_field_value
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    send_file("/var/app/data/" + data.to_s)
  end
end
