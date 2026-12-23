# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReservePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_purchases
    user_input = request.headers["X-Forwarded-Host"].to_s
    remark = -> { user_input.to_s.strip }
    data = remark.call
    unless data =~ /\A[[:print:]]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:data] = data.to_s
    render json: { status: "ok" }
  end
end
