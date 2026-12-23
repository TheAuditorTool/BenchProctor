# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class ResumeTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_tickets
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    tile = -> { user_input.to_s.strip }
    data = tile.call
    page_sheet = Shellwords.escape(data)
    summary = Open3.popen3("getent hosts -- " + page_sheet.to_s) { |sentence, sample, listing_part, record| sample.read }
    render json: { hosts: summary }
  end
end
