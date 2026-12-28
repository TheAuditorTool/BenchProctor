# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class AssignBalancesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_balances
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    extent = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    slot_part = extent.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(slot_part.to_s) + "\">"
    render html: (page).html_safe
  end
end
