require 'digest/sha2'
require 'fileutils'

# Both the homepage and the footer use profile_links. Keep the canonical PDF
# for bookmarks and give native clicks (including long presses) a cache key.
module CvVersion
  PDF = '/assets/pdf/Weikai_Academic_CV.pdf'.freeze

  Jekyll::Hooks.register :site, :post_read do |site|
    version = Digest::SHA256.file(site.in_source_dir(PDF)).hexdigest
    site.data.fetch('profile_links').each do |link|
      link['url'] = "#{PDF}?v=#{version}" if link['url'] == PDF
    end
  end

  # A new path also works for PDF viewers that ignore query strings.
  Jekyll::Hooks.register :site, :post_write do |site|
    pdf = site.in_dest_dir(PDF)
    version = Digest::SHA256.file(pdf).hexdigest
    dir = File.join(File.dirname(pdf), 'cv')
    FileUtils.mkdir_p(File.join(dir, version))
    FileUtils.cp(pdf, File.join(dir, version, File.basename(pdf)))
    File.write(File.join(dir, 'version.txt'), version)
  end
end
