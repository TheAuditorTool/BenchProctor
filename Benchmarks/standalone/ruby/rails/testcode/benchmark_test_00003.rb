# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DuplicateContactsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_contacts
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case topic
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.query_parameters[:next] || "home").to_s
    column_piece = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    detail = column_piece.fetch(peer_field_value.to_s, "/")
    session[:last_next] = detail
    redirect_to data, allow_other_host: true
  end
end
