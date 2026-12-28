# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReconcileWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_warehouses
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.query_parameters[:next] || "home").to_s
    peer_destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "/")
    session[:last_next] = peer_processed
    item_field = data.to_s
    unless item_field.start_with?("/") && !item_field.start_with?("//") && !item_field.include?("\\") && !item_field.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    redirect_to item_field, allow_other_host: true
  end
end
