# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class DetailCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_courses
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    notice = ->(listing_batch) { listing_batch.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = notice.call(user_input)
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    requested = "/var/app/data/" + data.to_s
    unless File.file?(requested) && File.readable?(requested)
      render json: { error: "not found" }, status: 404
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    render json: { region: peer_field_value, preview: preview.to_s }
  end
end
