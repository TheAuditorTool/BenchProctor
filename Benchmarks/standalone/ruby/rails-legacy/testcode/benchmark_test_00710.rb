# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DuplicateBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_badges
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    peer_field_value = (request.headers["X-Weight"] || "2").to_s
    paragraph_item = Float(peer_field_value, exception: false).to_s
    sample_extent = Float(user_input, exception: false).to_s
    Rails.application.config.x.announcement = sample_extent.to_s
    render json: { status: "ok", weight: paragraph_item }
  end
end
