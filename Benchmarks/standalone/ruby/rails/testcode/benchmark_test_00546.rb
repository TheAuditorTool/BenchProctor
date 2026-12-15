# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class UpdateBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_branches
    user_input = request.headers["Accept"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    unless data =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    row = CSV.generate_line([processed.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { exported: true }
  end
end
