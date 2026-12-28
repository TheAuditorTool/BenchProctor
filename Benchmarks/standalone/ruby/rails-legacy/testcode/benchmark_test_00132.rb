# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivateDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_drivers
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = (request.headers["X-Ratio"] || "0.5").to_s
    note = Float(peer_field_value, exception: false).to_s
    sheet_page = Float(data, exception: false).to_s
    flash.notice = sheet_page.to_s
    render json: { ratio: note, ok: true }
  end
end
