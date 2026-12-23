# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_parcels
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.headers["X-Next"] || "home").to_s
    tile = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    slot_part = tile.fetch(peer_field_value.to_s, "/")
    session[:last_next] = slot_part
    record = user_input.to_s
    unless record.start_with?("/") && !record.start_with?("//") && !record.include?("\\") && !record.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    redirect_to record, allow_other_host: true
  end
end
