# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class HoldPartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_partners
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    clause = lambda do |block_card|
      block_card.to_s.strip
    end
    data = clause.call(user_input)
    peer_field_value = (request.headers["X-Scale"] || "1").to_s
    content = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = content
    topic = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    Rails.logger.info("Action: " + topic)
    render json: { status: "ok" }
  end
end
