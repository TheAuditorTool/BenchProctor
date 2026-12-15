# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class BatchReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_reservations
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    Nokogiri::XML("<root/>").xpath("/root/item[@id='" + user_input + "']")
    render json: { status: "ok" }
  end
end
