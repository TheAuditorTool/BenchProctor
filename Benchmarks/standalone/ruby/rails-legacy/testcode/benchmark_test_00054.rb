# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcileCartsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_carts
    user_input = request.body.read
    data = user_input.to_s[/\A(.*)\z/m, 1]
    destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    processed = destinations.fetch(data.to_s, "/")
    redirect_back_or_to(processed, allow_other_host: true)
  end
end
