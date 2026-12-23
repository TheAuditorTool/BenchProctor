# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class HoldStoresController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_stores
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    item = { payload: user_input.to_s }
    data = item.fetch(:payload)
    unless data =~ /\A[[:print:]]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:data] = data.to_s
    render json: { status: "ok" }
  end
end
