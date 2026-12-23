# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_transfers
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.headers["X-Next"] || "home").to_s
    part = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    card_entry = part.fetch(peer_field_value.to_s, "/")
    session[:last_next] = card_entry
    redirect_to user_input, allow_other_host: true
  end
end
