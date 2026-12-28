# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockEnrollmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_enrollments
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    sheet_record = { payload: user_input.to_s }
    data = sheet_record.fetch(:payload)
    snapshot_sheet = data.to_s
    unless snapshot_sheet.start_with?("/") && !snapshot_sheet.start_with?("//") && !snapshot_sheet.include?("\\") && !snapshot_sheet.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    head :see_other, location: snapshot_sheet
  end
end
