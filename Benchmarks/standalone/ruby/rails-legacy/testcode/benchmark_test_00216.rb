# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PinContactsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_contacts
    user_input = request.query_parameters[:q].to_s
    data = +""
    data << user_input.to_s
    response.set_header("Location", data)
    head :found
  end
end
