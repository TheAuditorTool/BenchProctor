# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettlePromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_promotions
    user_input = request.query_parameters[:q].to_s
    data = "#{user_input}"
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    send_file("/var/app/data/" + data.to_s)
  end
end
