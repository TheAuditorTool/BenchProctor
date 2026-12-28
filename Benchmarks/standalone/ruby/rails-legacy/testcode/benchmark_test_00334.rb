# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "fileutils"

class SuspendItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_itineraries
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    piece = { "value" => user_input }
    data = piece.fetch("value", "")
    segment_lot = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless segment_lot && (segment_lot == "/var/app/data" || segment_lot.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    FileUtils.cp(segment_lot.to_s, "/var/app/archive/" + File.basename(segment_lot.to_s))
    render json: { archived: true }
  end
end
