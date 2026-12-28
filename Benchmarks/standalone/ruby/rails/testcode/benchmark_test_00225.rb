# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReservePickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_pickups
    user_input = request.query_parameters[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    portion = lambda do |outline_piece|
      outline_piece.to_s.strip
    end
    data = portion.call(user_input)
    response.set_cookie("session", { value: data, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
