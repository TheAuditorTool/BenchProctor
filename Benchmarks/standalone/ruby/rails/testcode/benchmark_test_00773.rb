# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CancelVouchersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_vouchers
    user_input = request.referer.to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    match = data.to_s.match(/\A(?<user>[\w.+-]+)@(?<domain>[\w-]+(?:\.[\w-]+)+)\z/)
    domain = (match&.[](:domain) || "unknown").downcase
    render json: { domain: domain }
  end
end
