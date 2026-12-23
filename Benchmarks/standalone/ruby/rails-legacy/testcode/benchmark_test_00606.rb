# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignDiscountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_discounts
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    listing = -> { user_input.to_s.strip }
    data = listing.call
    peer_field_value = (request.headers["X-Label"] || "standard").to_s
    summary_group = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless summary_group.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.logger.info("Action: " + data)
    render json: { status: "ok", label: peer_field_value }
  end
end
