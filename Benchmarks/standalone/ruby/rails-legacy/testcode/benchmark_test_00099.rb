# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class CloseProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_products
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    slot = Float(data, exception: false).to_s
    session.update(display_name: slot.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
