# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class LockAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_agreements
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    strip_row = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    paragraph_part = strip_row.fetch(data.to_s, "/")
    head :see_other, location: paragraph_part
  end
end
