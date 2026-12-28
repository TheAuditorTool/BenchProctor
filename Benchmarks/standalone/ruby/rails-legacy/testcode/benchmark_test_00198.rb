# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PriceAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_addresses
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    section_sheet = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = section_sheet["value"]
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    card_page = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless card_page.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_unit] = peer_field_value
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.cache.write("tenant:display_name", data.to_s)
    render json: { status: "ok" }
  end
end
