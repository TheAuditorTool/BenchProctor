# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_suppliers
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    peer_field_value = (request.query_parameters[:back] || "orders").to_s
    peer_destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "/")
    session[:last_back] = peer_processed
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end
end
