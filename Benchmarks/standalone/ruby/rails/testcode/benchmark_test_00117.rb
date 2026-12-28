# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class TrackCarriersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_carriers
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    part = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case part
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.query_parameters[:cancel] || "account").to_s
    topic_lot = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    page = topic_lot.fetch(peer_field_value.to_s, "/")
    session[:last_cancel] = page
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end
end
