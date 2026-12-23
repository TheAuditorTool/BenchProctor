# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ShowShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_shipments
    user_input = request.headers["Authorization"].to_s
    note = ->(detail_slip) { detail_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = note.call(user_input)
    matches = User.where("name = '#{data}'").to_a
    render json: { matches: matches.size }
  end
end
