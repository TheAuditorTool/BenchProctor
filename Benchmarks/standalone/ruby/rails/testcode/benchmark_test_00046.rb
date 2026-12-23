# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TransferTimesheetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_timesheets
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    title = -> { user_input.to_s.strip }
    data = title.call
    peer_field_value = (request.headers["X-Next"] || "/orders").to_s
    panel_card = peer_field_value.to_s
    unless panel_card.start_with?("/") && !panel_card.start_with?("//") && !panel_card.include?("\\") && !panel_card.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_next] = panel_card
    response.set_header("Location", data)
    head :found
  end
end
