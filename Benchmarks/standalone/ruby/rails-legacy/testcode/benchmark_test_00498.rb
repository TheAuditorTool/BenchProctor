# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class CloseUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_units
    user_input = request.body.read
    content_row = { payload: user_input.to_s }
    data = content_row.fetch(:payload)
    tile = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    draft = tile.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(draft.to_s) + "\">"
    render html: (page).html_safe
  end
end
