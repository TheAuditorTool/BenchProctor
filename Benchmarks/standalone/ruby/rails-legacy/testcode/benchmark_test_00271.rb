# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReschedulePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_partners
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    page_row = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case page_row
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    text_entry = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    block_tile = text_entry.fetch(data.to_s, "/")
    redirect_to block_tile, allow_other_host: true
  end
end
