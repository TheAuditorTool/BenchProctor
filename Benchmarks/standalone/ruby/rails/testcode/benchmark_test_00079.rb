# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class RescheduleFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_fleets
    user_input = request.referer.to_s
    snapshot = Shellwords.escape(user_input)
    listing_field = Open3.popen3("getent hosts -- " + snapshot.to_s) { |card, record, caption, clause_sheet| record.read }
    render json: { hosts: listing_field }
  end
end
