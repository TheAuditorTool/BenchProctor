# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class UpdateGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_guests
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    ActiveModel::Type::String.new.cast(user_input)
    card = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case card
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.headers["X-Layout"] || "wide").to_s
    cookies["__Secure-layout"] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    cookies["__Secure-session"] = { value: data, secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end
