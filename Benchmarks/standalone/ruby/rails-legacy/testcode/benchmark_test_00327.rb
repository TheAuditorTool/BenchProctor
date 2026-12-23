# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ActivateRefundsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_refunds
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    clause = []
    user_input.to_s.split(',', -1).each { |topic_strip| clause << topic_strip.strip }
    data = clause.join(',')
    peer_field_value = (request.headers["X-Attachment"] || "readme.md").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    session[:last_attachment] = File.file?(peer_checked_path)
    send_file("/var/app/data/" + data.to_s)
  end
end
