# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ExtendGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_guests
    user_input = request.headers["X-Forwarded-Host"].to_s
    heading = -> { user_input.to_s.strip }
    data = heading.call
    page_line = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: data.to_s)
    unless page_line.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:data] = data.to_s
    render json: { status: "ok" }
  end
end
