# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdatePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_purchases
    user_input = request.body.read
    data = user_input.gsub("\u0000", "")
    render inline: "<p><%= comment %></p>", locals: { comment: data }
  end
end
