# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class HoldExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_expenses
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    panel = lambda do |tile_card|
      tile_card.to_s.strip
    end
    data = panel.call(user_input)
    response.set_cookie("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
