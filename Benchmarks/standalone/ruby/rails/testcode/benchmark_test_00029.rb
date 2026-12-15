# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class UpdateDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_donations
    user_input = request.body.read
    data = +""
    data << user_input.to_s
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    Nokogiri::XML("<root/>").xpath("/root/item[@id='" + parsed_num + "']")
    render json: { status: "ok" }
  end
end
