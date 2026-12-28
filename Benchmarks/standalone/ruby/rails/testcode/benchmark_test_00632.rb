# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class CreateBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_badges
    user_input = request.query_parameters[:q].to_s
    peer_field_value = (request.headers["X-Label"] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    listing = File.realpath(File.join("/var/app/data", user_input)) rescue nil
    unless listing && (listing == "/var/app/data" || listing.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    FileUtils.cp(listing.to_s, "/var/app/archive/" + File.basename(listing.to_s))
    render json: { label: peer_field_value, archived: true }
  end
end
