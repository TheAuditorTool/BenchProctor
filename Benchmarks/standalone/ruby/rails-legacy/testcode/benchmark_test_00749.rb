# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ResumeArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_articles
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.headers["X-Next"] || "/orders").to_s
    record = peer_field_value.to_s
    unless record.start_with?("/") && !record.start_with?("//") && !record.include?("\\") && !record.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_next] = record
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end
end
