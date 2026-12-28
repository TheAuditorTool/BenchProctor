# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_agreements
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    detail = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless detail && (detail == "/var/app/data" || detail.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    send_file(detail.to_s)
  end
end
